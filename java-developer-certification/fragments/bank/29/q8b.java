public class Main {
  public static void main(String[] args) {
    try {
      Object any = new Exception();
    } catch (Exception e) {
      System.out.println("taken");
    }
  }
}
