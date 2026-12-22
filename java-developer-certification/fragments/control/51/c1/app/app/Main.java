package app;

public class Main {
  public static void main(String[] args) {
    var m = tool.Tool.class.getModule();
    System.out.println(m.getName());
  }
}
