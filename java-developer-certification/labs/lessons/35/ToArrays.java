import java.util.*;

public class ToArrays {
  public static void main(String[] args) {
    List<String> names = List.of("Emma", "Dune");
    Object[] all = names.toArray();
    String[] typed = names.toArray(new String[0]);
    String[] more = names.toArray(String[]::new);
    all[0] = 21;
    System.out.println(all[0] + " " + typed[0] + " " + more.length + " " + names);
  }
}
