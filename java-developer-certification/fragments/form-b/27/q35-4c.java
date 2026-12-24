public class Main {
  public static void main(String[] args) {
    System.out.println(size("Dune"));
  }
  static int size(Object o) {
    while (!(o instanceof String s))
      o = "";
    return s.length();
  }
}
