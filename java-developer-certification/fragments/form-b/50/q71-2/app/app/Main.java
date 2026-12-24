package app;

public class Main {
  public static void main(String[] args) {
    for (var t : java.util.ServiceLoader
        .load(api.Tool.class))
      System.out.print(t.name() + " ");
    System.out.println("end");
  }
}
