package app;

public class Main {
  public static void main(String[] args) {
    try {
      for (var t : java.util.ServiceLoader
          .load(api.Tool.class))
        System.out.println("one");
    } catch (Exception e) {
      System.out.println("caught");
    }
  }
}
