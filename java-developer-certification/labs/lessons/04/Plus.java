public class Plus {
  public static void main(String[] args) {
    String first = "Du";
    String second = first;
    first += "ne";
    System.out.println(first + " " + second);
    System.out.println(first == second);
  }
}
