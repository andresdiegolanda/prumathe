package app;

public class Main {
  public static void main(String[] args) throws Exception {
    System.out.println(lib.Lib.class.getModule().isNamed());
    try {
      System.out.println(Class.forName("lib.inner.Secret").getConstructor().newInstance() != null);
    } catch (IllegalAccessException closed) {
      System.out.println("closed");
    }
  }
}
