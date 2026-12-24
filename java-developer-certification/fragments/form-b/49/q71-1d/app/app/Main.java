package app;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var box = new lib.Box();
    var f = lib.Box.class
        .getDeclaredField("size");
    f.setAccessible(true);
    System.out.println(f.get(box));
  }
}
