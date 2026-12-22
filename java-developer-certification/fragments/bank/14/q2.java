public class Main {
  public static void main(String[] args) {
    seat:
    {
      for (int i = 0; i < 3; i++) {
        if (i == 1) break seat;
        if (i == 2) continue seat;
      }
    }
    System.out.println("end");
  }
}
