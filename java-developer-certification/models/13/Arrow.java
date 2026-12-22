public class Arrow {
  public static void main(String[] args) {
    int week = 2;
    switch (week) {
      case 1 ->
        System.out.println("remind");
      case 2 ->
        System.out.println("call");
      case 3 ->
        System.out.println("fine");
      default ->
        System.out.println("ban");
    }
  }
}
