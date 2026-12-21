public class Jagged {
  public static void main(String[] args) {
    int[][] shelves = new int[2][];
    shelves[0] = new int[1];
    shelves[1] = new int[4];
    System.out.println(shelves.length + " " + shelves[1].length);
    System.out.println(shelves[0][1]);
  }
}
