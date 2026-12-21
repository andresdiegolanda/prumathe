package course.lab;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The command of the lab kit. It only dispatches: one case per command.
 *
 * <p>check runs every program of a lesson and compares what it does with what the kit recorded.
 * record writes that record, and is for whoever maintains the kit.
 */
public final class Lab {
  /** The record of a folder: the JDK that ran it, the day and one line per program. */
  static final String EXPECTED = "expected.json";

  private static final Pattern FILE = Pattern.compile("^\\s*\\{\"file\":\"([^\"]+)\"");
  private static final Pattern HASH = Pattern.compile("\"sha256\":\"[0-9a-f]+\",");
  private static final Pattern JDK = Pattern.compile("\"jdk\": \"([^\"]+)\"");

  public static void main(String[] args) throws Exception {
    String command = args.length == 0 ? "help" : args[0];
    switch (command) {
      case "help" -> help();
      case "check" -> System.exit(check(folder(args)) ? 0 : 1);
      case "record" -> record(folder(args));
      default -> {
        System.err.println("Unknown command: " + command);
        help();
        System.exit(2);
      }
    }
  }

  private static void help() {
    System.out.println("lab check N       run the programs of lesson N and compare them with the record of the kit");
    System.out.println("lab check FOLDER  the same, for any folder with a record");
    System.out.println("lab record FOLDER write the record of a folder (maintenance)");
    System.out.println("JDK " + Runtime.version());
  }

  /** A lesson number names its folder: 1 is lessons/01. */
  private static Path folder(String[] args) {
    if (args.length < 2) {
      System.err.println("Say which lesson or folder: lab " + args[0] + " 1");
      System.exit(2);
    }
    Path folder = args[1].matches("\\d+") ? Path.of("lessons", String.format("%02d", Integer.parseInt(args[1]))) : Path.of(args[1]);
    if (!Files.isDirectory(folder)) {
      System.err.println("No such folder: " + folder);
      System.exit(2);
    }
    return folder;
  }

  private static List<Runner.Result> run(Path folder) throws Exception {
    List<Path> sources;
    try (var list = Files.list(folder)) {
      sources = list.filter(p -> p.getFileName().toString().endsWith(".java")).sorted().toList();
    }
    List<Runner.Result> results = new ArrayList<>();
    for (Path source : sources) results.add(Runner.run(source));
    return results;
  }

  /** Compares each program with its line of the record. The hash is left out: a reader may edit a file and still ask. */
  private static boolean check(Path folder) throws Exception {
    Path record = folder.resolve(EXPECTED);
    if (!Files.exists(record)) {
      System.err.println("No " + EXPECTED + " in " + folder);
      return false;
    }
    String text = Files.readString(record, StandardCharsets.UTF_8);
    Matcher jdk = JDK.matcher(text);
    if (jdk.find() && !jdk.group(1).equals(Runtime.version().toString())) {
      System.out.println("NOTE this JDK is " + Runtime.version() + "; the kit was recorded with " + jdk.group(1));
    }
    Map<String, String> expected = new LinkedHashMap<>();
    for (String line : text.split("\n")) {
      Matcher file = FILE.matcher(line);
      if (file.find()) expected.put(file.group(1), bare(line));
    }
    int passed = 0, total = 0;
    for (Runner.Result result : run(folder)) {
      total++;
      String want = expected.remove(result.file());
      if (want == null) {
        System.out.println("FAIL " + result.file() + " is not in the record of the kit");
      } else if (want.equals(bare(result.json()))) {
        passed++;
        System.out.println("PASS " + result.file() + " " + result.summary());
      } else {
        System.out.println("FAIL " + result.file() + " " + result.summary());
        System.out.println("     recorded: " + want);
      }
    }
    for (String missing : expected.keySet()) {
      total++;
      System.out.println("FAIL " + missing + " is in the record and not in the folder");
    }
    System.out.println(passed + " of " + total + " passed");
    return passed == total;
  }

  /** Writes the record, and leaves the file alone when nothing but the day would change. */
  private static void record(Path folder) throws Exception {
    List<Runner.Result> results = run(folder);
    StringBuilder body = new StringBuilder();
    for (int i = 0; i < results.size(); i++) {
      body.append("    ").append(results.get(i).json()).append(i < results.size() - 1 ? "," : "").append('\n');
      System.out.println("RECORDED " + results.get(i).file() + " " + results.get(i).summary());
    }
    String head = "{\n  \"jdk\": \"" + Runtime.version() + "\",\n  \"recorded\": \"";
    String tail = "\",\n  \"fragments\": [\n" + body + "  ]\n}\n";
    Path record = folder.resolve(EXPECTED);
    if (Files.exists(record)) {
      String old = Files.readString(record, StandardCharsets.UTF_8);
      if (old.startsWith(head) && old.endsWith(tail)) {
        System.out.println("Nothing changed in " + record);
        return;
      }
    }
    Files.writeString(record, head + LocalDate.now(ZoneOffset.UTC) + tail, StandardCharsets.UTF_8);
    System.out.println("Wrote " + record);
  }

  private static String bare(String line) {
    String trimmed = line.strip();
    if (trimmed.endsWith(",")) trimmed = trimmed.substring(0, trimmed.length() - 1);
    return HASH.matcher(trimmed).replaceFirst("");
  }
}
