public class Main {
  public static void main(String[] args) {
    try {
      open();
    } catch (Lost e) {
      e = new Lost();
    } catch (Torn | RuntimeException e) {
      Exception any = e;
      e = null;
      any = null;
    }
  }
  static void open() throws Lost, Torn { }
}
class Lost extends Exception { }
class Torn extends Exception { }
