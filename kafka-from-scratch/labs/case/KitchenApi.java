import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;

/**
 * The kitchen of the café, outside Kafka: it prints one ticket for each request it accepts.
 *
 * <pre>
 * POST   /tickets?event=E1&order=order-0   prints a ticket and answers with its line
 * GET    /tickets                          lists what was printed, one line per ticket
 * DELETE /tickets                          empties the kitchen
 * </pre>
 *
 * The tickets live in memory: restarting the service empties the kitchen.
 */
public class KitchenApi {
  record Ticket(int number, String event, String order) {
    String line() {
      return "ticket=" + number + " event=" + event + " order=" + order;
    }
  }

  private static final List<Ticket> printed = new ArrayList<>();
  private static int next = 1;

  /** Prints a ticket. The printer takes a moment, and several requests can arrive at once. */
  static Ticket print(String event, String order) throws InterruptedException {
    Thread.sleep(50);
    synchronized (printed) {
      Ticket ticket = new Ticket(next++, event, order);
      printed.add(ticket);
      return ticket;
    }
  }

  static String list() {
    synchronized (printed) {
      StringBuilder out = new StringBuilder();
      for (Ticket ticket : printed) {
        out.append(ticket.line()).append('\n');
      }
      return out.toString();
    }
  }

  static void empty() {
    synchronized (printed) {
      printed.clear();
      next = 1;
    }
  }

  private static Map<String, String> query(HttpExchange exchange) {
    Map<String, String> out = new HashMap<>();
    String raw = exchange.getRequestURI().getQuery();
    for (String pair : raw == null ? new String[0] : raw.split("&")) {
      int cut = pair.indexOf('=');
      if (cut > 0) {
        out.put(pair.substring(0, cut), pair.substring(cut + 1));
      }
    }
    return out;
  }

  private static void answer(HttpExchange exchange, int status, String body) throws IOException {
    byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
    exchange.sendResponseHeaders(status, bytes.length);
    try (var out = exchange.getResponseBody()) {
      out.write(bytes);
    }
  }

  private static void tickets(HttpExchange exchange) throws IOException {
    try {
      switch (exchange.getRequestMethod()) {
        case "POST" -> {
          Map<String, String> q = query(exchange);
          if (q.get("event") == null || q.get("order") == null) {
            answer(exchange, 400, "event and order are required\n");
            return;
          }
          Ticket ticket = print(q.get("event"), q.get("order"));
          System.out.println("ACCEPTED " + ticket.line());
          answer(exchange, 200, ticket.line() + "\n");
        }
        case "GET" -> answer(exchange, 200, list());
        case "DELETE" -> {
          empty();
          answer(exchange, 200, "empty\n");
        }
        default -> answer(exchange, 405, "POST, GET or DELETE\n");
      }
    } catch (InterruptedException ex) {
      Thread.currentThread().interrupt();
      answer(exchange, 500, "interrupted\n");
    }
  }

  public static void main(String[] args) throws IOException {
    HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
    server.createContext("/tickets", KitchenApi::tickets);
    server.setExecutor(Executors.newFixedThreadPool(8));
    server.start();
    System.out.println("KITCHEN READY on 8080");
  }
}
