package app;

public class Main {
  public static void main(String[] args) {
    show(Main.class);
    show(lib.Lib.class);
  }
  static void show(Class<?> type) {
    System.out.println(type.getModule()
        .isNamed());
  }
}
