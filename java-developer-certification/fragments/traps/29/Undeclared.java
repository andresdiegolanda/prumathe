public class Undeclared {
  public static void main(String[] args) {
    open();
  }
  static void open() {
    throw new Exception();
  }
}
