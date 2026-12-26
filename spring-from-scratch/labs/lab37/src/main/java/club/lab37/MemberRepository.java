package club.lab37;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/** Saves and finds members. There is no SQL here: the EntityManager writes it. */
@Repository
public class MemberRepository {

    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void save(Member member) {
        entityManager.persist(member);
    }

    /** The member with this number, or null. */
    public Member find(Long id) {
        return entityManager.find(Member.class, id);
    }

    /** Nothing here says save: look at what happens with the row. */
    @Transactional
    public void rename(Long id, String fullName) {
        Member member = entityManager.find(Member.class, id);
        member.setFullName(fullName);
    }
}
