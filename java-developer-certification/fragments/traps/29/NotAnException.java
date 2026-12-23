public class NotAnException {
  public static void main(String[] args) {
    try {
      throw new StackOverflowError();
    } catch (Exception e) {
      System.out.println("taken");
    }
  }
}
