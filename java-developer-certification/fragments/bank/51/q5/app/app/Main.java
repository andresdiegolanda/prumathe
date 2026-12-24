package app;

public class Main {
  public static void main(String[] args) {
    var m = tool.in.Pen.class.getModule();
    var d = m.getDescriptor();
    System.out.println(d.isAutomatic()
        + " " + m.isExported("tool.in"));
  }
}
