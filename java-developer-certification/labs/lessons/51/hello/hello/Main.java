package hello;

public class Main {
  public static void main(String[] args) {
    System.out.println("hello from " + Main.class.getModule().getName());
  }
}
