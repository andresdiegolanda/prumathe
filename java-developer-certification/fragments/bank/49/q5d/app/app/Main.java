package app;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var f = Class.forName("lib.Box")
        .getDeclaredField("size");
    f.setAccessible(true);
    System.out.println(f.get(null));
  }
}
