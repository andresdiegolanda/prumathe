package club.lab09.app.fees;

import club.lab09.app.ClubService;

/** The monthly fee. Its mark is the one of the club, not one of Spring. */
@ClubService
public class FeeService {

    public int monthly() {
        return 30;
    }
}
