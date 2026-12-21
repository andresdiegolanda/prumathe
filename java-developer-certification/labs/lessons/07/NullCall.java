public class NullCall {
  String name = "kit";

  public static void main(String[] args) {
    NullCall nothing = null;
    nothing.hello();
    System.out.println(nothing.name);
  }

  static void hello() {
    System.out.println("static: no object needed");
  }
}
