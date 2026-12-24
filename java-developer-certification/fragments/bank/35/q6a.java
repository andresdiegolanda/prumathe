import java.util.*;
public class Main {
  public static void main(String[] args) {
    var list = Arrays.asList("b", "a");
    list.set(0, null);
    System.out.println("ok");
  }
}
