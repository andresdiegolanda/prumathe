package app;

public class Main {
  public static void main(String[] args) {
    try {
      Class.forName("lib.Box");
      System.out.println("found");
    } catch (ClassNotFoundException e) {
      System.out.println("missing");
    }
  }
}
