import java.util.*;
public class Titles {
  public static void main(String[] args) {
    var titles = new HashMap<Integer, String>();
    titles.put(3, "Dune");
    titles.put(19, "Emma");
    String old = titles.put(3, "Odas");
    String got = titles.get(19);
    System.out.println(old + " " + got);
  }
}
