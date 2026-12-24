import java.util.*;
public class Main {
  public static void main(String[] args) {
    String[] names = {"b", "a"};
    var list = Arrays.asList(names);
    list.set(1, "c");
    names[0] = "d";
    System.out.println(list);
  }
}
