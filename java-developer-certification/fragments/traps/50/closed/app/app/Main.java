package app;

public class Main {
  public static void main(String[] args) {
    for (var t : java.util.ServiceLoader
        .load(api.Tool.class)) {
      var m = t.getClass().getModule();
      System.out.println(m.getName() + " "
          + m.isExported("plug"));
    }
  }
}
