package app;

public class Main {
  public static void main(String[] args) {
    var mine = Main.class.getModule();
    var other = lib.Lib.class.getModule();
    System.out.println(mine.isNamed()
        + " " + other.isNamed());
  }
}
