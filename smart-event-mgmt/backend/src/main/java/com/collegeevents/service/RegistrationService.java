package com.collegeevents.service;

import com.collegeevents.dto.RegistrationDTO;
import com.collegeevents.model.Event;
import com.collegeevents.model.Registration;
import com.collegeevents.model.Student;
import com.collegeevents.repository.EventRepository;
import com.collegeevents.repository.RegistrationRepository;
import com.collegeevents.repository.StudentRepository;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

/**
 * RegistrationService - handles event registration and PDF certificate generation
 */
@Service
public class RegistrationService {

    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private StudentRepository studentRepository;

    // ---- REGISTER STUDENT FOR EVENT ----
    public RegistrationDTO.Response registerForEvent(RegistrationDTO.Request request) {
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found!"));

        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found!"));

        // Check if event is closed
        if (event.getStatus() == Event.EventStatus.CLOSED) {
            throw new RuntimeException("Registration is closed for this event!");
        }

        // Check for duplicate registration
        if (registrationRepository.existsByStudentAndEvent(student, event)) {
            throw new RuntimeException("Student is already registered for this event!");
        }

        Registration registration = Registration.builder()
                .student(student)
                .event(event)
                .build();

        Registration saved = registrationRepository.save(registration);
        return toResponse(saved);
    }

    // ---- GET ALL PARTICIPANTS FOR AN EVENT (Admin) ----
    public List<RegistrationDTO.Response> getParticipantsByEvent(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found!"));
        return registrationRepository.findByEvent(event)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ---- GET ALL EVENTS FOR A STUDENT ----
    public List<RegistrationDTO.Response> getEventsByStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found!"));
        return registrationRepository.findByStudent(student)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ---- CANCEL REGISTRATION ----
    public void cancelRegistration(Long registrationId) {
        if (!registrationRepository.existsById(registrationId)) {
            throw new RuntimeException("Registration not found!");
        }
        registrationRepository.deleteById(registrationId);
    }

    // ---- GENERATE PDF CERTIFICATE ----
    public byte[] generateCertificate(Long registrationId) throws Exception {
        Registration reg = registrationRepository.findById(registrationId)
                .orElseThrow(() -> new RuntimeException("Registration not found!"));

        Student student = reg.getStudent();
        Event event = reg.getEvent();

        // Create PDF document
        Document document = new Document(PageSize.A4.rotate()); // Landscape for certificate
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PdfWriter writer = PdfWriter.getInstance(document, out);
        document.open();

        // ---- CERTIFICATE DESIGN ----
        // Background color
        PdfContentByte canvas = writer.getDirectContentUnder();
        canvas.setColorFill(new BaseColor(230, 245, 255));
        canvas.rectangle(0, 0, document.getPageSize().getWidth(), document.getPageSize().getHeight());
        canvas.fill();

        // Border rectangle
        canvas.setColorStroke(new BaseColor(0, 102, 204));
        canvas.setLineWidth(4);
        canvas.rectangle(20, 20, document.getPageSize().getWidth() - 40, document.getPageSize().getHeight() - 40);
        canvas.stroke();

        // Inner border
        canvas.setColorStroke(new BaseColor(0, 153, 255));
        canvas.setLineWidth(1.5f);
        canvas.rectangle(28, 28, document.getPageSize().getWidth() - 56, document.getPageSize().getHeight() - 56);
        canvas.stroke();

        // College name header
        Font collegeFont = new Font(Font.FontFamily.TIMES_ROMAN, 16, Font.BOLD, new BaseColor(0, 51, 153));
        Paragraph college = new Paragraph("🎓 SMART COLLEGE OF ENGINEERING & TECHNOLOGY", collegeFont);
        college.setAlignment(Element.ALIGN_CENTER);
        college.setSpacingBefore(40);
        document.add(college);

        // Title
        Font titleFont = new Font(Font.FontFamily.TIMES_ROMAN, 38, Font.BOLD, new BaseColor(0, 102, 204));
        Paragraph title = new Paragraph("Certificate of Participation", titleFont);
        title.setAlignment(Element.ALIGN_CENTER);
        title.setSpacingBefore(15);
        document.add(title);

        // Subtitle line
        Font subFont = new Font(Font.FontFamily.HELVETICA, 13, Font.ITALIC, new BaseColor(80, 80, 80));
        Paragraph sub = new Paragraph("This is to proudly certify that", subFont);
        sub.setAlignment(Element.ALIGN_CENTER);
        sub.setSpacingBefore(25);
        document.add(sub);

        // Student Name
        Font nameFont = new Font(Font.FontFamily.TIMES_ROMAN, 32, Font.BOLD, new BaseColor(0, 51, 153));
        Paragraph name = new Paragraph(student.getName().toUpperCase(), nameFont);
        name.setAlignment(Element.ALIGN_CENTER);
        name.setSpacingBefore(10);
        document.add(name);

        // Details line
        Font detailFont = new Font(Font.FontFamily.HELVETICA, 12, Font.NORMAL, new BaseColor(60, 60, 60));
        Paragraph details = new Paragraph(
                student.getDepartment() + " | Roll No: " + student.getRollNumber() + " | Year: " + student.getYear(),
                detailFont);
        details.setAlignment(Element.ALIGN_CENTER);
        details.setSpacingBefore(5);
        document.add(details);

        // Participation text
        Font paraFont = new Font(Font.FontFamily.HELVETICA, 14, Font.NORMAL, new BaseColor(50, 50, 50));
        Paragraph participation = new Paragraph("has successfully participated in", paraFont);
        participation.setAlignment(Element.ALIGN_CENTER);
        participation.setSpacingBefore(20);
        document.add(participation);

        // Event Name
        Font eventFont = new Font(Font.FontFamily.TIMES_ROMAN, 26, Font.BOLD | Font.ITALIC, new BaseColor(0, 102, 51));
        Paragraph eventName = new Paragraph("\"" + event.getTitle() + "\"", eventFont);
        eventName.setAlignment(Element.ALIGN_CENTER);
        eventName.setSpacingBefore(8);
        document.add(eventName);

        // Event details
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd MMMM yyyy, hh:mm a");
        String eventDetails = "Held on: " + event.getEventDate().format(formatter) + "  |  Venue: " + event.getVenue();
        Paragraph eventDetailPara = new Paragraph(eventDetails, subFont);
        eventDetailPara.setAlignment(Element.ALIGN_CENTER);
        eventDetailPara.setSpacingBefore(5);
        document.add(eventDetailPara);

        // Divider line (simulated)
        Paragraph divider = new Paragraph("─────────────────────────────────────────────────────────────────────", detailFont);
        divider.setAlignment(Element.ALIGN_CENTER);
        divider.setSpacingBefore(20);
        document.add(divider);

        // Date issued
        String issued = "Date of Registration: " + reg.getRegisteredAt().format(DateTimeFormatter.ofPattern("dd MMMM yyyy"));
        Paragraph issuedPara = new Paragraph(issued, detailFont);
        issuedPara.setAlignment(Element.ALIGN_CENTER);
        issuedPara.setSpacingBefore(5);
        document.add(issuedPara);

        // Signature area
        Font sigFont = new Font(Font.FontFamily.TIMES_ROMAN, 13, Font.BOLD, new BaseColor(0, 51, 153));
        Paragraph sig = new Paragraph("\n\n\n_____________________          _____________________\n" +
                "   Event Coordinator                    Principal\n" +
                "Smart College of Engineering", sigFont);
        sig.setAlignment(Element.ALIGN_CENTER);
        sig.setSpacingBefore(10);
        document.add(sig);

        document.close();
        return out.toByteArray();
    }

    // ---- HELPER: Convert Registration → DTO ----
    private RegistrationDTO.Response toResponse(Registration reg) {
        return RegistrationDTO.Response.builder()
                .id(reg.getId())
                .studentId(reg.getStudent().getId())
                .studentName(reg.getStudent().getName())
                .studentEmail(reg.getStudent().getEmail())
                .rollNumber(reg.getStudent().getRollNumber())
                .department(reg.getStudent().getDepartment())
                .eventId(reg.getEvent().getId())
                .eventTitle(reg.getEvent().getTitle())
                .eventStatus(reg.getEvent().getStatus().name())
                .eventDate(reg.getEvent().getEventDate())
                .registeredAt(reg.getRegisteredAt())
                .build();
    }
}
