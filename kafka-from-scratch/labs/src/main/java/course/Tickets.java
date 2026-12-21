package course;

import static course.Kafka.BOOT;
import static course.Kafka.admin;
import static course.Kafka.consumerProps;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.apache.kafka.clients.admin.Admin;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.apache.kafka.clients.consumer.KafkaConsumer;

/**
 * The case of lesson 34: a consumer that asks the kitchen, a service outside Kafka, for one ticket
 * per ready-for-kitchen event, and a check that looks at the tickets, never at the code.
 */
final class Tickets {
  private static final String OUTPUT = "lab34-output";
  private static final String GROUP = "tickets-34";
  private static final String CRASH = "INTENTIONAL CRASH";
  private static final int AT_ONCE = 8;

  /** The kitchen inside the Docker network, unless the environment says otherwise. */
  private static final String KITCHEN =
      System.getenv().getOrDefault("KITCHEN_URL", "http://kitchen:8080");

  private static final Pattern EVENT_ID = Pattern.compile("\"eventId\":\"([^\"]+)\"");
  private static final Pattern TICKET =
      Pattern.compile("ticket=(\\d+) event=(\\S+) order=(\\S+)");

  private static final HttpClient HTTP =
      HttpClient.newBuilder()
          .version(HttpClient.Version.HTTP_1_1)
          .connectTimeout(Duration.ofSeconds(5))
          .build();

  /** The last answer of the kitchen to each event of this run. */
  private static final Map<String, Reply> answers = new LinkedHashMap<>();

  private Tickets() {}

  record Event(String id, String order) {
    static Event of(ConsumerRecord<String, String> r) {
      Matcher m = EVENT_ID.matcher(String.valueOf(r.value()));
      if (!m.find()) {
        throw new IllegalStateException("A record of " + OUTPUT + " has no event ID: " + r.value());
      }
      return new Event(m.group(1), r.key());
    }
  }

  record Ticket(int number, String event, String order) {
    static List<Ticket> parse(String text) {
      return TICKET
          .matcher(text)
          .results()
          .map(m -> new Ticket(Integer.parseInt(m.group(1)), m.group(2), m.group(3)))
          .toList();
    }

    String line() {
      return "ticket=" + number + " event=" + event + " order=" + order;
    }
  }

  record Reply(int status, Ticket ticket) {
    boolean ok() {
      return status == 200 && ticket != null;
    }

    String problem() {
      return status == 200 ? "an answer without a ticket" : "HTTP " + status;
    }
  }

  /**
   * The consumer of the kitchen: it asks for one ticket per event and then commits its position.
   * With crash, it exits right after the first ticket and before any commit, so the restart asks
   * for that ticket again. list prints what the kitchen printed; verify repeats the crash and the
   * restart, and checks the tickets.
   */
  static void tickets(String action) throws Exception {
    waitForKitchen();
    switch (action) {
      case "list" -> {
        list();
        return;
      }
      case "verify" -> {
        verify();
        return;
      }
      case "crash", "resume" -> {}
      default -> throw new IllegalArgumentException("tickets crash, resume, list or verify");
    }
    try (KafkaConsumer<String, String> c =
        new KafkaConsumer<>(consumerProps(BOOT, GROUP, "read_committed"))) {
      var records = Consuming.snapshot(c, OUTPUT, true);
      if (records.isEmpty()) {
        System.out.println("NO EVENTS LEFT for " + GROUP + " in " + OUTPUT);
        return;
      }
      // Three partitions have no order between them: by event ID, every run asks in the same order.
      records.sort(Comparator.comparing(r -> Event.of(r).id()));
      for (var r : records) {
        Event event = Event.of(r);
        Reply reply = ask(event);
        answers.put(event.id(), reply);
        if (!reply.ok()) {
          throw new IllegalStateException(
              "The kitchen gave "
                  + event.id()
                  + " "
                  + reply.problem()
                  + ". Nothing was committed.");
        }
        System.out.println("TICKET FOR " + event.id() + ": " + reply.ticket().line());
        if (action.equals("crash")) {
          throw new IllegalStateException(
              CRASH + " before the position was committed. Run tickets resume.");
        }
      }
      c.commitSync();
      System.out.println(
          "COMMITTED the position of " + GROUP + " after " + records.size() + " events.");
    }
  }

  /** What the kitchen printed, one line per ticket, and the events that have more than one. */
  private static void list() throws Exception {
    List<Ticket> all = printed();
    all.forEach(t -> System.out.println(t.line()));
    Map<String, List<Ticket>> byEvent =
        all.stream()
            .collect(Collectors.groupingBy(Ticket::event, LinkedHashMap::new, Collectors.toList()));
    String repeated =
        byEvent.entrySet().stream()
            .filter(e -> e.getValue().size() > 1)
            .map(e -> e.getKey() + " (" + numbers(e.getValue()) + ")")
            .collect(Collectors.joining(", "));
    System.out.println(
        count(all.size(), "ticket")
            + " for "
            + count(byEvent.size(), "event")
            + ". Events with more than one ticket: "
            + (repeated.isEmpty() ? "none" : repeated)
            + ".");
  }

  /** Empties the kitchen, returns the group to the beginning and prints PASS or what it saw. */
  private static void verify() throws Exception {
    List<Event> events = committedEvents();
    if (events.size() != 6 || events.stream().map(Event::id).distinct().count() != 6) {
      throw new IllegalStateException(
          OUTPUT
              + " has "
              + count(events.size(), "committed event")
              + " and this check needs six different ones. Run steps 1 to 4 of lesson 34 first.");
    }
    Consuming.reset(OUTPUT, GROUP);
    call("DELETE", "/tickets");
    String failure = check(events);
    if (failure != null) {
      System.out.println("FAIL: " + failure);
      System.exit(1);
    }
    System.out.println(
        "PASS: six tickets for six events, the retry of "
            + events.get(0).id()
            + " got ticket "
            + answers.get(events.get(0).id()).ticket().number()
            + " again, "
            + AT_ONCE
            + " simultaneous requests got one ticket, zero lag.");
  }

  /** The four checks, from outside the kitchen. Returns what went wrong, or null. */
  private static String check(List<Event> events) throws Exception {
    Event first = events.get(0);
    // 1. The crash and the restart leave exactly one ticket per event.
    String refused = replay("crash", null);
    if (refused != null) {
      return refused;
    }
    int original = answers.get(first.id()).ticket().number();
    refused = replay("resume", first);
    if (refused != null) {
      return refused;
    }
    List<Ticket> all = printed();
    String repeated = repeated(events, all);
    if (repeated != null) {
      return repeated;
    }
    for (Event e : events) {
      if (of(e, all).isEmpty()) {
        return missing(e, events, all);
      }
    }
    if (all.size() != events.size()) {
      return "the kitchen lists " + all.size() + " tickets for " + events.size() + " events.";
    }
    // 2. One more request for an event already printed gets the ticket of the first time.
    Reply retry = ask(first);
    answers.put(first.id(), retry);
    if (!retry.ok()) {
      return refusedRetry(first, retry);
    }
    if (retry.ticket().number() != original) {
      return "the retry of "
          + first.id()
          + " got ticket "
          + retry.ticket().number()
          + "; the first time it got ticket "
          + original
          + ".";
    }
    // 3. Several requests for one new event, all at once, get one ticket.
    String race = race(new Event("E" + (events.size() + 1), first.order()));
    if (race != null) {
      return race;
    }
    repeated = repeated(events, printed());
    if (repeated != null) {
      return repeated;
    }
    // 4. The group has nothing left to read.
    long lag = Consuming.lag(OUTPUT, GROUP);
    return lag == 0 ? null : GROUP + " has lag " + lag + " after the restart.";
  }

  /** Runs the consumer; returns what the kitchen refused, if it refused something. */
  private static String replay(String action, Event retried) throws Exception {
    try {
      tickets(action);
    } catch (IllegalStateException ex) {
      for (var answer : answers.entrySet()) {
        if (!answer.getValue().ok()) {
          return retried != null && retried.id().equals(answer.getKey())
              ? refusedRetry(retried, answer.getValue())
              : answer.getKey() + " got " + answer.getValue().problem() + ", not a ticket.";
        }
      }
      if (!String.valueOf(ex.getMessage()).startsWith(CRASH)) {
        throw ex;
      }
      System.out.println(CRASH + " before the position was committed, then the restart:");
    }
    return null;
  }

  private static String refusedRetry(Event e, Reply reply) {
    return "the retry of "
        + e.id()
        + " got "
        + reply.problem()
        + ", not its ticket. A consumer that retries needs the result of the first time.";
  }

  private static String repeated(List<Event> events, List<Ticket> all) {
    for (Event e : events) {
      List<Ticket> own = of(e, all);
      if (own.size() > 1) {
        return e.id()
            + " has "
            + own.size()
            + " tickets ("
            + numbers(own)
            + "). The kitchen printed again an event it had already printed. Lesson 17 shows why"
            + " the event arrives twice.";
      }
    }
    return null;
  }

  private static String missing(Event e, List<Event> events, List<Ticket> all) {
    Ticket given = answers.get(e.id()).ticket();
    if (!all.contains(given)) {
      return e.id()
          + " got ticket "
          + given.number()
          + ", but the kitchen does not list it. DELETE /tickets has to empty everything the"
          + " kitchen keeps.";
    }
    List<String> sameOrder =
        events.stream().filter(x -> x.order().equals(e.order())).map(Event::id).toList();
    long tickets = all.stream().filter(t -> t.order().equals(e.order())).count();
    return e.order()
        + " has "
        + count(tickets, "ticket")
        + " for "
        + count(sameOrder.size(), "event")
        + " ("
        + String.join(", ", sameOrder)
        + "): "
        + e.id()
        + " was lost. Lesson 18: what identifies an event?";
  }

  private static String race(Event fresh) throws Exception {
    List<Reply> replies = new ArrayList<>();
    try (var pool = Executors.newFixedThreadPool(AT_ONCE)) {
      Callable<Reply> request = () -> ask(fresh);
      for (var done : pool.invokeAll(Collections.nCopies(AT_ONCE, request))) {
        replies.add(done.get());
      }
    }
    String requests = AT_ONCE + " simultaneous requests for one event";
    for (Reply reply : replies) {
      if (!reply.ok()) {
        return "one of "
            + requests
            + " got "
            + reply.problem()
            + ", not its ticket. A consumer that retries needs the result of the first time.";
      }
    }
    int tickets = of(fresh, printed()).size();
    if (tickets != 1) {
      return requests
          + " got "
          + count(tickets, "ticket")
          + ". Checking and printing are two separate moments.";
    }
    return replies.stream().distinct().count() == 1
        ? null
        : requests + " printed one ticket, but the answers name different ones.";
  }

  /** The committed events of the topic, by event ID, read without moving any bookmark. */
  private static List<Event> committedEvents() throws Exception {
    try (Admin a = admin()) {
      if (!a.listTopics().names().get(30, TimeUnit.SECONDS).contains(OUTPUT)) {
        return List.of();
      }
    }
    return Consuming.read(OUTPUT, "read_committed").stream()
        .map(Event::of)
        .sorted(Comparator.comparing(Event::id))
        .toList();
  }

  private static Reply ask(Event e) throws Exception {
    HttpResponse<String> r =
        call("POST", "/tickets?event=" + encode(e.id()) + "&order=" + encode(e.order()));
    List<Ticket> found = Ticket.parse(r.body());
    return new Reply(r.statusCode(), found.isEmpty() ? null : found.get(0));
  }

  private static List<Ticket> printed() throws Exception {
    return Ticket.parse(call("GET", "/tickets").body());
  }

  private static HttpResponse<String> call(String method, String path) throws Exception {
    HttpRequest request =
        HttpRequest.newBuilder(URI.create(KITCHEN + path))
            .timeout(Duration.ofSeconds(10))
            .method(method, HttpRequest.BodyPublishers.noBody())
            .build();
    return HTTP.send(request, HttpResponse.BodyHandlers.ofString());
  }

  /** A kitchen that was just created takes a moment to compile and listen. */
  private static void waitForKitchen() throws Exception {
    long end = System.nanoTime() + Duration.ofSeconds(15).toNanos();
    while (true) {
      try {
        call("GET", "/tickets");
        return;
      } catch (IOException ex) {
        if (System.nanoTime() > end) {
          throw new IllegalStateException(
              "The kitchen does not answer at "
                  + KITCHEN
                  + ". Start it with: docker compose --profile case up -d kitchen. If you already"
                  + " did, see why it stopped with: docker compose logs kitchen");
        }
        Thread.sleep(500);
      }
    }
  }

  private static List<Ticket> of(Event e, List<Ticket> all) {
    return all.stream().filter(t -> t.event().equals(e.id())).toList();
  }

  private static String numbers(List<Ticket> tickets) {
    List<String> n = tickets.stream().map(t -> String.valueOf(t.number())).toList();
    int last = n.size() - 1;
    return last == 0 ? n.get(0) : String.join(", ", n.subList(0, last)) + " and " + n.get(last);
  }

  private static String count(long n, String noun) {
    return n + " " + noun + (n == 1 ? "" : "s");
  }

  private static String encode(String value) {
    return URLEncoder.encode(value, StandardCharsets.UTF_8);
  }
}
