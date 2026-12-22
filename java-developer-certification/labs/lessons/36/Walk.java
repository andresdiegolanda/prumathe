import java.util.*;

public class Walk {
  public static void main(String[] args) {
    Map<String, Integer> days = new LinkedHashMap<>();
    days.put("Emma", 21);
    days.put("Dune", 14);
    days.put("Faust", 7);
    for (Map.Entry<String, Integer> e : days.entrySet()) if (e.getValue() < 20) e.setValue(e.getValue() * 2);
    days.keySet().remove("Emma");
    days.values().removeIf(d -> d > 20);
    days.forEach((title, d) -> System.out.println(title + " " + d));
    days.replaceAll((title, d) -> d + title.length());
    System.out.println(days);
  }
}
