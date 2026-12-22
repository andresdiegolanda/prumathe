public class Main {
  public static void main(String[] args) {
    int[][] grid = {{1}, {2}};
    for (int[] row : grid) {
      row[0] = 9;
      row = new int[] {7};
    }
    System.out.println(grid[0][0]);
  }
}
