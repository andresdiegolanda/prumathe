package app;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var box = Class.forName("lib.Box");
    var f = box.getDeclaredField("size");
    f.setAccessible(true);
    System.out.println(f.get(null));
  }
}
