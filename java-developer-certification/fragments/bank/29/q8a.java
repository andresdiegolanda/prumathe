public class Main {
  public static void main(String[] args) {
    try {
      throw new Error();
    } catch (Exception e) {
      System.out.println("taken");
    }
  }
}
