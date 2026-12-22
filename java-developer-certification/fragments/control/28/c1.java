import java.util.ArrayList;

public class Main {
  public static void main(String[] args) {
    var days = new ArrayList<Integer>();
    days.add(14);
    ArrayList raw = days;
    raw.add("Dune");
    System.out.println(days.size());
  }
}
