public class NotInTheContract {
  public static void main(String[] args) {
    Runnable r = () -> open();
    r.run();
  }
  static void open() throws Exception { }
}
