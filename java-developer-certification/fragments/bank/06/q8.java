public class Main {
  public static void main(String[] args) {
    int[][] grid = {{1, 2}, {3, 4}};
    int[][] copy = grid.clone();
    copy[0][0] = 9;
    copy[1] = new int[] {8, 8};
    System.out.print(grid[0][0] + " ");
    System.out.print(grid[1][0]);
  }
}
