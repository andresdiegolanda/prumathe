package app;

public class Main {
  public static void main(String[] args) {
    java.util.ServiceLoader
        .load(api.Tool.class).stream()
        .skip(1)
        .forEach(p -> p.get());
    System.out.println("end");
  }
}
