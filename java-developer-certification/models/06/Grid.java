public class Grid {
  public static void main(String[] args) {
    int[][] grid = new int[2][];
    grid[0] = new int[2];
    grid[1] = new int[3];
    grid[1][2] = 7;
    System.out.println(grid[1].length);
    System.out.println(grid[0][2]);
  }
}
