import java.util.*;
public class Main {
  public static void main(String[] args) {
    var list = Arrays.asList("b", "a");
    list.remove(list.get(0));
    System.out.println("ok");
  }
}
