public class Main {
  public static void main(String[] args) {
    try {
      throw null;
    } catch (Exception e) {
      System.out.println("taken");
    }
  }
}
