import java.util.*;

public class Ends {
  public static void main(String[] args) {
    var row = new ArrayDeque<String>();
    row.addLast("Emma");
    row.addLast("Dune");
    row.addFirst("Faust");
    String a = row.pollFirst();
    String b = row.pollLast();
    System.out.println(a + " " + b);
  }
}
