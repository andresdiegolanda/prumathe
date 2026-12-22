public class Main {
  public static void main(String[] args) {
    Integer limit = null;
    Integer other = limit;
    System.out.println(limit == other);
    System.out.println("limit: " + limit);
    System.out.println(limit == 0);
    System.out.println(other.equals(0));
  }
}
