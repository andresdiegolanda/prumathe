import java.util.*;

public class EndsStack {
  public static void main(String[] args) {
    var row = new ArrayDeque<String>();
    row.push("Emma");
    row.push("Dune");
    row.push("Faust");
    String a = row.pop();
    String b = row.pop();
    System.out.println(a + " " + b);
  }
}
