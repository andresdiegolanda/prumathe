public class Main {
  public static void main(String[] args) {
    int n = 9;
    int days = 5;
    switch (n) {
      case 1 -> days = 14;
      case 2 -> days = 7;
    }
    System.out.println(days);
  }
}
