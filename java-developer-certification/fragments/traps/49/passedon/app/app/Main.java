package app;

public class Main {
  public static void main(String[] args) {
    var m = log.Log.class.getModule();
    var me = Main.class.getModule();
    System.out.println(me.canRead(m));
  }
}
