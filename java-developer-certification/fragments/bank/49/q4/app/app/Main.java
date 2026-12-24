package app;

public class Main {
  public static void main(String[] args) {
    var me = Main.class.getModule();
    for (var s : "b c d".split(" ")) {
      var m = ModuleLayer.boot()
          .findModule(s).get();
      System.out.println(me.canRead(m));
    }
  }
}
