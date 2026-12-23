public class Main {
  public static void main(String[] args) {
    System.out.println(no("Dune"));
  }
  static boolean no(Object any) {
    return !(any instanceof String s)
      && s.length() == 4
      ;
  }
}
