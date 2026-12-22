public class Main {
  public static void main(String[] args) {
    int n = 3;
    int total = 0;
    switch (n) {
      case 3:
        total += 3;
      case 2:
        total += 2;
        break;
      case 1:
        total += 1;
    }
    System.out.println(total);
  }
}
