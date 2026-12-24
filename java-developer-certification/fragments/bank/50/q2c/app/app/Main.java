package app;

public class Main {
  public static void main(String[] args) {
    var all = java.util.ServiceLoader
        .load(api.Tool.class);
    System.out.println(
        all.findFirst().get().name());
  }
}
