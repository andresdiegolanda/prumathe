public class Main {
  public static void main(String[] args) {
    System.out.println(size("Dune"));
  }
  static int size(Object o) {
    if (o instanceof String s
        && s.isEmpty()) return 0;
    return s.length();
  }
}
