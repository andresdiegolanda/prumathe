import java.util.*;

public class Answers {
  public static void main(String[] args) {
    Map<String, Integer> days = new TreeMap<>();
    System.out.println(days.put("Emma", 21) + " " + days.put("Emma", 14));
    System.out.println(days.putIfAbsent("Emma", 7) + " " + days.putIfAbsent("Dune", 7));
    System.out.println(days.get("Odas") + " " + days.getOrDefault("Odas", 0));
    System.out.println(days.remove("Odas") + " " + days.remove("Dune"));
    days.put("Faust", null);
    System.out.println(days.get("Faust") + " " + days.containsKey("Faust") + " " + days.getOrDefault("Faust", 0));
    System.out.println(days);
  }
}
