import java.util.*;
public class Main {
  public static void main(String[] args) {
    List<Number> all = new ArrayList<>();
    all.add(14);
    List<? super Integer> to = all;
    to.add(21);
    System.out.println(to.size());
  }
}
