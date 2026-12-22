public class Branch {
  public static void main(String[] args) {
    int days = 20;
    if (days > 30) {
      System.out.println("lost");
    } else if (days > 14) {
      System.out.println("late");
    } else {
      System.out.println("fine");
    }
    System.out.println("end");
  }
}
