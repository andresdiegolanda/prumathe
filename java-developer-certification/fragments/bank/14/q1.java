public class Main {
  public static void main(String[] args) {
    int n = 0;
    rows:
    for (int i = 0; i < 3; i++) {
      for (int j = 0; j < 3; j++) {
        if (i == 1)
          continue rows;
        if (j == 2)
          break;
        n++;
      }
    }
    System.out.println(n);
  }
}
