public class Main {
  public static void main(String[] args) {
    show(5);
  }
  static void show(Double x) {
    System.out.print("Double ");
  }
  static void show(Number x) {
    System.out.print("Number ");
  }
}
