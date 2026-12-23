public class Main {
  public static void main(String[] args) {
    try {
      throw new Throwable();
    } catch (Exception e) {
      System.out.println("taken");
    }
  }
}
