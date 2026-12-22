package app;

public class Main {
  public static void main(String[] args) {
    var me = Main.class.getModule();
    ModuleLayer.boot().modules().stream()
        .filter(me::canRead)
        .map(Module::getName)
        .filter(n -> n.length() < 4)
        .sorted()
        .forEach(System.out::println);
  }
}
