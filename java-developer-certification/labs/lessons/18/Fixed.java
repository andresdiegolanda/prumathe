public class Fixed {
  public static void main(String[] args) {
    final StringBuilder title = new StringBuilder("Dune");
    title.append("!");
    System.out.println(title);
    final int[] days = {14, 21};
    days[0] = 7;
    System.out.println(days[0]);
  }
}
